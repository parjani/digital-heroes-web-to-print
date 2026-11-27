
const supabaseAdmin = require("../config/supabaseAdmin");

// Get all registered customers (admin only)
const getAdminCustomers = async (req, res) => {
    try {
        // Verify admin role
        const { data: profile, error: profileError } = await supabaseAdmin
            .from("profiles")
            .select("role")
            .eq("id", req.user.id)
            .single();

        if (profileError || profile?.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Admin access denied",
            });
        }

        // Fetch registered users from Supabase Auth
        const { data: usersData, error: usersError } =
            await supabaseAdmin.auth.admin.listUsers({
                page: 1,
                perPage: 1000,
            });

        if (usersError) throw usersError;

        // Fetch profile information
        const { data: profiles, error: profilesError } =
            await supabaseAdmin
                .from("profiles")
                .select("id, full_name, role");

        if (profilesError) throw profilesError;

        // Fetch orders to calculate customer order counts
        const { data: orders, error: ordersError } =
            await supabaseAdmin
                .from("orders")
                .select("id, user_id");

        if (ordersError) throw ordersError;

        // Combine user, profile and order information
        const customers = usersData.users
            .filter((user) => {
                const userProfile = profiles.find(
                    (profile) => profile.id === user.id
                );

                return userProfile?.role !== "admin";
            })
            .map((user) => {
                const userProfile = profiles.find(
                    (profile) => profile.id === user.id
                );

                const customerOrders = orders.filter(
                    (order) => order.user_id === user.id
                );

                return {
                    id: user.id,
                    email: user.email,
                    full_name:
                        userProfile?.full_name ||
                        user.user_metadata?.full_name ||
                        "Unknown Customer",
                    created_at: user.created_at,
                    order_count: customerOrders.length,
                };
            });

        return res.status(200).json({
            success: true,
            count: customers.length,
            customers,
        });

    } catch (error) {
        console.error("Get admin customers error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch customers",
        });
    }
};

const getAdminCustomerById = async (req, res) => {
    try {
        // Verify admin role
        const { data: profile, error: profileError } = await supabaseAdmin
            .from("profiles")
            .select("role")
            .eq("id", req.user.id)
            .single();

        if (profileError || profile?.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Admin access denied",
            });
        }

        const { id } = req.params;

        // Fetch customer from Supabase Auth
        const { data: userData, error: userError } =
            await supabaseAdmin.auth.admin.getUserById(id);

        if (userError || !userData?.user) {
            return res.status(404).json({
                success: false,
                message: "Customer not found",
            });
        }

        const customer = userData.user;

        // Fetch customer profile
        const { data: customerProfile, error: customerProfileError } =
            await supabaseAdmin
                .from("profiles")
                .select("id, full_name, role")
                .eq("id", id)
                .single();

        if (customerProfileError && customerProfileError.code !== "PGRST116") {
            throw customerProfileError;
        }

        if (customerProfile?.role === "admin") {
            return res.status(404).json({
                success: false,
                message: "Customer not found",
            });
        }

        // Fetch customer's orders
        const { data: orders, error: ordersError } =
            await supabaseAdmin
                .from("orders")
                .select("*")
                .eq("user_id", id)
                .order("created_at", { ascending: false });

        if (ordersError) throw ordersError;

        return res.status(200).json({
            success: true,
            customer: {
                id: customer.id,
                email: customer.email,
                full_name:
                    customerProfile?.full_name ||
                    customer.user_metadata?.full_name ||
                    "Unknown Customer",
                created_at: customer.created_at,
                order_count: orders.length,
                orders,
            },
        });
    } catch (error) {
        console.error("Get admin customer details error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch customer details",
        });
    }
};

const getAdminDashboard = async (req, res) => {
    try {
        // Verify admin role
        const { data: profile, error: profileError } = await supabaseAdmin
            .from("profiles")
            .select("role")
            .eq("id", req.user.id)
            .single();

        if (profileError || profile?.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Admin access denied",
            });
        }

        // Fetch all orders
        const { data: orders, error: ordersError } = await supabaseAdmin
            .from("orders")
            .select("*")
            .order("created_at", { ascending: false });

        if (ordersError) throw ordersError;

        // Fetch profiles
        const { data: profiles, error: profilesError } = await supabaseAdmin
            .from("profiles")
            .select("id, full_name, role");

        if (profilesError) throw profilesError;

        // Fetch registered users
        const { data: usersData, error: usersError } =
            await supabaseAdmin.auth.admin.listUsers({
                page: 1,
                perPage: 1000,
            });

        if (usersError) throw usersError;

        // Fetch products
        const { data: products, error: productsError } = await supabaseAdmin
            .from("products")
            .select("id");

        if (productsError) throw productsError;

        // Exclude admin accounts from customer count
        const totalCustomers = usersData.users.filter((user) => {
            const userProfile = profiles.find(
                (item) => item.id === user.id
            );

            return userProfile?.role !== "admin";
        }).length;

        // Count orders by status
        const pendingOrders = orders.filter(
            (order) =>
                order.status === "awaiting_payment" &&
                order.payment_status !== "paid"
        ).length;

        const processingOrders = orders.filter(
            (order) =>
                order.status === "processing" &&
                order.payment_status === "paid"
        ).length;

        const completedOrders = orders.filter(
            (order) => order.status === "completed"
        ).length;

        // Calculate revenue from paid orders
        const totalRevenue = orders.reduce((total, order) => {
            if (order.payment_status !== "paid") return total;

            const amount =
                order.pricing?.grandTotal ??
                order.pricing?.total ??
                order.total_amount ??
                0;

            return total + Number(amount);
        }, 0);

        // Recent five orders
        const recentOrders = orders.slice(0, 5).map((order) => {
            const customerProfile = profiles.find(
                (item) => item.id === order.user_id
            );

            const authUser = usersData.users.find(
                (user) => user.id === order.user_id
            );

            return {
                ...order,
                customer_name:
                    customerProfile?.full_name ||
                    authUser?.user_metadata?.full_name ||
                    "Unknown Customer",
                customer_email: authUser?.email || "No email",
            };
        });

        return res.status(200).json({
            success: true,
            dashboard: {
                totalOrders: orders.length,
                totalCustomers,
                totalProducts: products.length,
                totalRevenue,
                pendingOrders,
                processingOrders,
                completedOrders,
                recentOrders,
            },
        });
    } catch (error) {
        console.error("Get admin dashboard error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard data",
        });
    }
};

module.exports = {
    getAdminCustomers,
    getAdminCustomerById,
    getAdminDashboard
};
