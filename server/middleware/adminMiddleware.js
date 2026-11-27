
const supabaseAdmin = require("../src/config/supabaseAdmin");

const adminMiddleware = async (req, res, next) => {
    try {
        const { data: profile, error } = await supabaseAdmin
            .from("profiles")
            .select("role")
            .eq("id", req.user.id)
            .single();

        if (error || !profile || profile.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin only.",
            });
        }

        next();
    } catch (error) {
        console.error("Admin authorization error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to verify admin access",
        });
    }
};

module.exports = adminMiddleware;
