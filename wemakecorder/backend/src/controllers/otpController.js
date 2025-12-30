import { Resend } from "resend";

export const sendEmail = async (req, res) => {
    const { email, otp } = req.body;
    const resend = new Resend(process.env.RESEND_API_KEY);
    try {
        await resend.emails.send({
            from: "no-reply@yourdomain.com",
            to: email,
            subject: "Your OTP Code",
            html: `<p>Your OTP is <b>${otp}</b>. It expires in 5 minutes.</p>`,
        });
        res.status(200).json({ message: "OTP sent successfully" });
    } catch (error) {
        console.error("Error sending OTP email:", error);
        res.status(500).json({ message: "OTP email failed" });
    }
};
