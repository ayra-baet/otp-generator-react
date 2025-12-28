function OtpGenerator() {
    return(
        <div className="container">
            <h1 className="otp-title">OTP Generator</h1>
            <h2 className="otp-display">Click 'Generate OTP' to get a code</h2>
            <p className="otp-timer" aria-live="polite"></p>
            <button className="generate-otp-button">Generate OTP</button>
        </div>
    );
}

export default OtpGenerator;