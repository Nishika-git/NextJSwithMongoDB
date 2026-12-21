export default function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");

        return res.status(405).json({
            message: "Method not allowed",
        });
    }

    const secure =
        process.env.NODE_ENV === "production"
            ? "; Secure"
            : "";

    res.setHeader(
        "Set-Cookie",
        `accessToken=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0${secure}`
    );

    return res.status(200).json({
        message: "Logged out successfully",
    });
}