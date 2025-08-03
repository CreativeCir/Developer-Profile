import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      shows: false,
      timeSinceMount: 0,
      person: {
        fullName: "Eghosa Adezi",
        bio: "Passionate software developer with 3 years of experience building robust web applications and solving complex problems",
        imgSrc: "https://via.placeholder.com/150?text=Eghosa+Adezi", // Custom placeholder
        profession: "Software Developer"
      }
    };
  }

  componentDidMount() {
    this.mountTime = new Date();
    this.interval = setInterval(() => {
      this.setState({
        timeSinceMount: Math.floor((new Date() - this.mountTime) / 1000)
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  render() {
    const { shows, person, timeSinceMount } = this.state;

    return (
      <div className="App">
        <h1>Developer Profile Dashboard</h1>
        
        <button onClick={this.toggleShow}>
          {shows ? 'Hide My Profile' : 'Show My Profile'}
        </button>

        {shows && (
          <div className="profile-card">
            <img src={person.imgSrc} alt={person.fullName} />
            <h2>{person.fullName}</h2>
            <p><strong>Profession:</strong> {person.profession}</p>
            <p><strong>Experience:</strong> 3 years</p>
            <p><strong>Bio:</strong> {person.bio}</p>
          </div>
        )}

        <div className="timer">
          Profile component loaded <strong>{timeSinceMount}</strong> seconds ago
        </div>
      </div>
    );
  }
}

export default App;