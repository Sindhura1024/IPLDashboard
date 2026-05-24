// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

class TeamMatches extends Component {
  state = {teamDetails: {}, isLoading: true}

  componentDidMount() {
    this.getTeamDetails()
  }

  getTeamDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    this.setState({teamDetails: data, isLoading: false})
  }

  render() {
    const {teamDetails, isLoading} = this.state
    return (
      <div className="team-matches-container">
        {isLoading ? (
          <div testid="loader">
            <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
          </div>
        ) : (
          <div className="teams-container">
            <img
              src={teamDetails.team_banner_url}
              alt="team banner"
              className="team-image"
            />
            <LatestMatch matchDetails={teamDetails.latest_match_details} />
            <ul className="match-card-container">
              {teamDetails.recent_matches.map(match => (
                <li key={match.id} className="match-card-item">
                  <MatchCard cardDetails={match} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default TeamMatches
