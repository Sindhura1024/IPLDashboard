import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import TeamCard from '../TeamCard'
import './index.css'

class Home extends Component {
  state = {teamList: [], isLoading: true}

  componentDidMount() {
    this.getTeamList()
  }

  getTeamList = async () => {
    const teamsApiUrl = 'https://apis.ccbp.in/ipl'
    const response = await fetch(teamsApiUrl)
    const data = await response.json()
    const parsedData = data.teams.map(eachItem => ({
      name: eachItem.name,
      id: eachItem.id,
      teamImageUrl: eachItem.team_image_url,
    }))
    this.setState({teamList: parsedData, isLoading: false})
  }

  render() {
    const {teamList, isLoading} = this.state
    return (
      <div className="ipl-dashboard-container">
        <div className="dashboard-header">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            className="ipl-logo-img"
            alt="ipl logo"
          />
          <h1 className="dashboard-heading">IPL Dashboard</h1>
        </div>
        <ul className="list-item-container">
          {isLoading ? (
            <div testid="loader">
              <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
            </div>
          ) : (
            teamList.map(eachTeam => (
              <li key={eachTeam.id} className="list-item">
                <TeamCard teamDetails={eachTeam} />
              </li>
            ))
          )}
        </ul>
      </div>
    )
  }
}

export default Home
