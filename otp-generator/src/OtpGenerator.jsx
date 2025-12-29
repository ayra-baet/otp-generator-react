import { useState, useEffect } from "react";

function OtpGenerator() {
    const [otp, setOtp] = useState("");
    const [timer, setTimer] = useState(0);
    const [isDisabled, setIsDisabled] = useState(false);

    const generateOtp = () => {
        let result = "";
        let digits = "0123456789";

        for (let i = 0; i < 6; i++) {
            result += digits[Math.floor(Math.random() * digits.length)];
        }

        setOtp(result);
        setTimer(5);
        setIsDisabled(true);
    }

    useEffect(() => {
        let intervalId;

        if (timer > 0 && isDisabled) {
            intervalId = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000)
        }

        if (timer === 0 && isDisabled) {
            setIsDisabled(false);
        }

        return () => clearInterval(intervalId)
    }, [timer, isDisabled]);

    return(
        <div className="container">
            <h1 className="otp-title">OTP Generator</h1>
            <h2 className="otp-display">
                {otp ? otp : "Click 'Generate OTP' to get a code"}
            </h2>
            <p className="otp-timer" aria-live="polite">
                {timer > 0 && isDisabled
                ? `Expires in: ${timer} seconds`
                : timer === 0 && otp
                ? "OTP expired. Click the button to generate a new OTP"
                : ""}
            </p>
            <button 
                className="generate-otp-button"
                onClick={generateOtp}
                disabled={isDisabled}
            >
                Generate OTP
            </button>
        </div>
    );
}

export default OtpGenerator;