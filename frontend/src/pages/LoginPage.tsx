import { useState } from "react";
import "./LoginPage.css";

type LoginPageProps = {
  onLogin: () => void;
};

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    // Demo login only.
    // Django authentication will be connected later.
    onLogin();
  }

  return (
    <main className="login-page">
      <section className="login-art-panel">
        <div className="login-brand">
          <div className="brand-symbol">武</div>
          <div>
            <h1>DOJO</h1>
            <span>Martial Arts Trainer</span>
          </div>
        </div>

        <div className="login-art-content">
          <p className="eyebrow">THE WAY OF THE WARRIOR</p>

          <h2>
            Train with purpose.
            <br />
            <span>Grow with discipline.</span>
          </h2>

          <p className="login-description">
            Every master was once a beginner.
            Your journey starts with one step.
          </p>

          <div className="pixel-dojo" aria-label="Animated pixel martial artist">
            <div className="pixel-sun" />
            <div className="pixel-floor" />

            <div className="pixel-warrior">
              <div className="pixel-head" />
              <div className="pixel-body" />
              <div className="pixel-belt" />
              <div className="pixel-arm pixel-arm-back" />
              <div className="pixel-arm pixel-arm-front" />
              <div className="pixel-leg pixel-leg-back" />
              <div className="pixel-leg pixel-leg-front" />
            </div>

            <div className="pixel-shadow" />
          </div>
        </div>

        <p className="login-art-footer">
          DISCIPLINE · RESPECT · PERSEVERANCE
        </p>
      </section>

      <section className="login-form-panel">
        <div className="login-form-container">
          <div className="mobile-brand">
            <div className="brand-symbol">武</div>
            <span>DOJO</span>
          </div>

          <p className="eyebrow">WELCOME BACK</p>
          <h2>Continue your journey.</h2>
          <p className="form-subtitle">
            Sign in to continue your martial arts training.
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />

            <div className="password-label-row">
              <label htmlFor="password">Password</label>
              <button
                type="button"
                className="text-button"
                onClick={() =>
                  alert("Password reset will be connected to the backend later.")
                }
              >
                Forgot password?
              </button>
            </div>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />

            <button type="submit" className="login-submit">
              Enter the dojo
              <span>→</span>
            </button>
          </form>

          <div className="login-divider">
            <span>YOUR TRAINING. YOUR JOURNEY.</span>
          </div>

          <p className="login-bottom-text">
            New to martial arts?{" "}
            <button
              type="button"
              className="text-button"
              onClick={() =>
                alert("Registration will be implemented in a later step.")
              }
            >
              Start your journey
            </button>
          </p>

          <p className="login-legal">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </section>
    </main>
  );
}
