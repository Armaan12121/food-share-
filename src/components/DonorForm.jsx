import React, { Component } from 'react';

/**
 * DonorForm — Stateful Class Component (Experiment 2a)
 *
 * Manages form input state using this.state.
 * Calls onSubmit prop when the form is submitted.
 */
class DonorForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      foodName: '',
      quantity: '',
      location: '',
      expiryTime: '',
      description: '',
      donor: '',
      showSuccess: false,
      errors: {},
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(e) {
    const { name, value } = e.target;
    this.setState({
      [name]: value,
      errors: { ...this.state.errors, [name]: '' },
    });
  }

  validate() {
    const errors = {};
    if (!this.state.foodName.trim()) errors.foodName = 'Food name is required';
    if (!this.state.quantity.trim()) errors.quantity = 'Quantity is required';
    if (!this.state.location.trim()) errors.location = 'Location is required';
    if (!this.state.expiryTime) errors.expiryTime = 'Expiry time is required';
    if (!this.state.donor.trim()) errors.donor = 'Donor name is required';
    return errors;
  }

  handleSubmit(e) {
    e.preventDefault();
    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    const { foodName, quantity, location, expiryTime, description, donor } = this.state;
    this.props.onSubmit({ foodName, quantity, location, expiryTime, description, donor });

    // Reset form and show success
    this.setState({
      foodName: '',
      quantity: '',
      location: '',
      expiryTime: '',
      description: '',
      donor: '',
      showSuccess: true,
      errors: {},
    });

    // Hide success after 3 seconds
    setTimeout(() => this.setState({ showSuccess: false }), 3000);
  }

  render() {
    const { foodName, quantity, location, expiryTime, description, donor, showSuccess, errors } =
      this.state;

    return (
      <div className="donor-form-card animate-fade-in-up">
        <div className="card" style={{ padding: 'var(--space-xl)' }}>
          <h2
            style={{
              fontSize: 'var(--font-size-xl)',
              fontWeight: 700,
              marginBottom: 'var(--space-xs)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-sm)',
            }}
          >
            🍽️ Post Excess Food
          </h2>
          <p
            style={{
              fontSize: 'var(--font-size-sm)',
              color: 'var(--clr-text-secondary)',
              marginBottom: 'var(--space-xl)',
            }}
          >
            Fill in the details to share your excess food with organizations in need.
          </p>

          <form onSubmit={this.handleSubmit} id="donor-form">
            <div className="form-group">
              <label className="form-label" htmlFor="foodName">
                Food Name *
              </label>
              <input
                className="form-input"
                type="text"
                id="foodName"
                name="foodName"
                value={foodName}
                onChange={this.handleChange}
                placeholder="e.g. Fresh Sandwiches"
              />
              {errors.foodName && (
                <span style={{ color: '#EF5350', fontSize: 'var(--font-size-xs)' }}>
                  {errors.foodName}
                </span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="quantity">
                  Quantity *
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="quantity"
                  name="quantity"
                  value={quantity}
                  onChange={this.handleChange}
                  placeholder="e.g. 25 pieces"
                />
                {errors.quantity && (
                  <span style={{ color: '#EF5350', fontSize: 'var(--font-size-xs)' }}>
                    {errors.quantity}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="donor">
                  Donor Name *
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="donor"
                  name="donor"
                  value={donor}
                  onChange={this.handleChange}
                  placeholder="e.g. Sunrise Café"
                />
                {errors.donor && (
                  <span style={{ color: '#EF5350', fontSize: 'var(--font-size-xs)' }}>
                    {errors.donor}
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="location">
                Pickup Location *
              </label>
              <input
                className="form-input"
                type="text"
                id="location"
                name="location"
                value={location}
                onChange={this.handleChange}
                placeholder="e.g. 123 Main St, City"
              />
              {errors.location && (
                <span style={{ color: '#EF5350', fontSize: 'var(--font-size-xs)' }}>
                  {errors.location}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="expiryTime">
                Expiry Time *
              </label>
              <input
                className="form-input"
                type="datetime-local"
                id="expiryTime"
                name="expiryTime"
                value={expiryTime}
                onChange={this.handleChange}
              />
              {errors.expiryTime && (
                <span style={{ color: '#EF5350', fontSize: 'var(--font-size-xs)' }}>
                  {errors.expiryTime}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">
                Description (optional)
              </label>
              <textarea
                className="form-input"
                id="description"
                name="description"
                value={description}
                onChange={this.handleChange}
                placeholder="Any additional details about the food..."
                rows={3}
              />
            </div>

            <div className="form-submit-area">
              <button type="submit" className="btn btn-primary btn-lg" id="submit-food-btn">
                🚀 Post Food
              </button>
            </div>
          </form>
        </div>

        {showSuccess && (
          <div className="toast toast-success" id="success-toast">
            ✅ Food posted successfully! Organizations have been notified.
          </div>
        )}
      </div>
    );
  }
}

export default DonorForm;
