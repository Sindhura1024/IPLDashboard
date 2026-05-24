// Write your code here
import {Component} from 'react'
import {Link} from 'react-router-dom'
import './index.css'

class TeamCard extends Component {
  render() {
    const {teamDetails} = this.props
    const {id, name, teamImageUrl} = teamDetails

    return (
      <Link to={`/team-matches/${id}`} className="link-item">
        <div className="team-items-container">
          <img src={teamImageUrl} className="team-img" alt={name} />
          <p className="team-name">{name}</p>
        </div>
      </Link>
    )
  }
}

export default TeamCard
