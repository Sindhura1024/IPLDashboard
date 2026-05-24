import {Component} from 'react'
import './index.css'

class MatchCard extends Component {
  render() {
    const {cardDetails} = this.props
    return (
      <div className="match-list-item-container">
        <img
          src={cardDetails.competing_team_logo}
          alt={`competing team ${cardDetails.competing_team}`}
          className="competing-team-match-image"
        />
        <p className="comp-team-name">{cardDetails.competing_team}</p>
        <p className="match-result">{cardDetails.result}</p>
        <p className={cardDetails.match_status}>{cardDetails.match_status}</p>
      </div>
    )
  }
}

export default MatchCard
