import { INDIAN_STATES } from "../data/states";

export default function AstroForm({ formData, onChange, onSubmit, isLoading }) {
  return (
    <section className="form-section">
      <div className="form-card">
        <div className="card-heading">
          <div>
            <p className="card-small">PERSONAL DETAILS</p>
            <h2>Tell Us About Yourself</h2>
          </div>

          <div className="sparkle">✨</div>
        </div>

        <form onSubmit={onSubmit}>
          <div className="input-group">
            <label htmlFor="first">FIRST NAME</label>
            <input
              type="text"
              id="first"
              name="firstName"
              value={formData.firstName}
              onChange={onChange}
              placeholder="Enter your first name"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="last">LAST NAME</label>
            <input
              type="text"
              id="last"
              name="lastName"
              value={formData.lastName}
              onChange={onChange}
              placeholder="Enter your last name"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="birthDate">DATE OF BIRTH</label>
            <input
              type="date"
              id="birthDate"
              name="birthDate"
              value={formData.birthDate}
              onChange={onChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="location">LOCATION OF BIRTH</label>
            <input
              type="text"
              id="location"
              name="birthLocation"
              value={formData.birthLocation}
              onChange={onChange}
              placeholder="Search your state"
              list="states"
              required
            />
            <datalist id="states">
              {INDIAN_STATES.map((state) => (
                <option key={state} value={state} />
              ))}
            </datalist>
          </div>

          <button type="submit" id="insightBtn" disabled={isLoading}>
            {isLoading ? (
              <span>✦ READING THE STARS...</span>
            ) : (
              <>
                <span>REVEAL MY INSIGHTS</span>
                <span className="arrow">→</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}