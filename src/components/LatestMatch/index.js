// Write your code here
import {Component} from 'react'
import './index.css'

class LatestMatch extends Component {
  render() {
    const {matchDetails} = this.props
    return (
      <div className="match-details-container">
        <div className="left-match-details">
          <p className="competing-team-name">{matchDetails.competing_team}</p>
          <p className="match-date">{matchDetails.date}</p>
          <p className="venue">{matchDetails.venue}</p>
          <p className="result">{matchDetails.result}</p>
        </div>
        <img
          src={matchDetails.competing_team_logo}
          alt={`latest match ${matchDetails.competing_team}`}
          className="competing-team-img"
        />
        <div className="right-match-details">
          <p className="first-innings-heading">First Innings</p>
          <p className="first-innings-value">{matchDetails.first_innings}</p>
          <p className="second-innings">Second Innings</p>
          <p className="second-innings-value">{matchDetails.second_innings}</p>
          <p className="man-of-match-heading">Man Of The Match</p>
          <p className="man-of-match-value">{matchDetails.man_of_the_match}</p>
          <p className="umpire-heading">Umpires</p>
          <p className="umpire-value">{matchDetails.umpires}</p>
        </div>
      </div>
    )
  }
}

export default LatestMatch
