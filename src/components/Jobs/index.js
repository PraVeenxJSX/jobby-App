import {Component} from 'react'
import Cookies from 'js-cookie'

import {BsSearch} from 'react-icons/bs'

import Header from '../Header'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'
import Profile from '../Profile'
import JobCard from '../JobCard'

import {
  employmentTypesList,
  salaryRangesList,
  locationsList,
} from '../../constants'

import './index.css'

const apiStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    profileStatus: apiStatus.initial,
    jobsStatus: apiStatus.initial,

    profileData: {},

    jobsList: [],

    searchInput: '',

    activeSalaryRange: '',

    activeEmploymentTypes: [],
    activeLocations: [],
  }

  componentDidMount() {
    this.getProfile()
    this.getJobs()
  }

  getProfile = async () => {
    this.setState({
      profileStatus: apiStatus.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch('https://apis.ccbp.in/profile', options)

    if (response.ok) {
      const data = await response.json()

      const updatedData = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }

      this.setState({
        profileData: updatedData,
        profileStatus: apiStatus.success,
      })
    } else {
      this.setState({
        profileStatus: apiStatus.failure,
      })
    }
  }

  getJobs = async () => {
    this.setState({
      jobsStatus: apiStatus.inProgress,
    })

    const {activeEmploymentTypes, activeSalaryRange, searchInput} = this.state

    const employmentType = activeEmploymentTypes.join(',')

    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentType}&minimum_package=${activeSalaryRange}&search=${searchInput}`

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()

      const updatedJobs = data.jobs.map(eachJob => ({
        id: eachJob.id,
        title: eachJob.title,
        rating: eachJob.rating,
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
      }))

      this.setState({
        jobsList: updatedJobs,
        jobsStatus: apiStatus.success,
      })
    } else {
      this.setState({
        jobsStatus: apiStatus.failure,
      })
    }
  }

  onChangeSearch = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  onClickSearch = () => {
    this.getJobs()
  }

  onChangeSalary = event => {
    this.setState(
      {
        activeSalaryRange: event.target.value,
      },
      this.getJobs,
    )
  }

  onChangeEmploymentType = event => {
    const {activeEmploymentTypes} = this.state

    if (event.target.checked) {
      this.setState(
        {
          activeEmploymentTypes: [...activeEmploymentTypes, event.target.value],
        },
        this.getJobs,
      )
    } else {
      this.setState(
        {
          activeEmploymentTypes: activeEmploymentTypes.filter(
            each => each !== event.target.value,
          ),
        },
        this.getJobs,
      )
    }
  }

  onChangeLocation = event => {
    const {activeLocations} = this.state

    if (event.target.checked) {
      this.setState({
        activeLocations: [...activeLocations, event.target.value],
      })
    } else {
      this.setState({
        activeLocations: activeLocations.filter(
          each => each !== event.target.value,
        ),
      })
    }
  }

  renderProfileSuccessView = () => {
    const {profileData} = this.state

    return <Profile profileData={profileData} />
  }

  renderProfileFailureView = () => (
    <button type="button" onClick={this.getProfile}>
      Retry
    </button>
  )

  renderProfileSection = () => {
    const {profileStatus} = this.state

    switch (profileStatus) {
      case apiStatus.success:
        return this.renderProfileSuccessView()

      case apiStatus.failure:
        return this.renderProfileFailureView()

      case apiStatus.inProgress:
        return <LoaderView />

      default:
        return null
    }
  }

  renderJobsSuccessView = () => {
    const {jobsList, activeLocations} = this.state

    const filteredJobsList =
      activeLocations.length === 0
        ? jobsList
        : jobsList.filter(job => activeLocations.includes(job.location))

    if (filteredJobsList.length === 0) {
      return (
        <div className="no-jobs-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
          />

          <h1>No Jobs Found</h1>

          <p>We could not find any jobs. Try other filters.</p>
        </div>
      )
    }

    return (
      <ul>
        {filteredJobsList.map(job => (
          <JobCard key={job.id} jobDetails={job} />
        ))}
      </ul>
    )
  }

  renderJobsSection = () => {
    const {jobsStatus} = this.state

    switch (jobsStatus) {
      case apiStatus.success:
        return this.renderJobsSuccessView()

      case apiStatus.failure:
        return <FailureView retry={this.getJobs} />

      case apiStatus.inProgress:
        return <LoaderView />

      default:
        return null
    }
  }

  render() {
    const {searchInput} = this.state

    return (
      <>
        <Header />

        <div className="jobs-container">
          <div className="filters-section">
            {this.renderProfileSection()}

            <hr />

            <h1>Type of Employment</h1>

            <ul>
              {employmentTypesList.map(each => (
                <li key={each.employmentTypeId}>
                  <input
                    type="checkbox"
                    id={each.employmentTypeId}
                    value={each.employmentTypeId}
                    onChange={this.onChangeEmploymentType}
                  />

                  <label htmlFor={each.employmentTypeId}>{each.label}</label>
                </li>
              ))}
            </ul>

            <hr />

            <h1>Salary Range</h1>

            <ul>
              {salaryRangesList.map(each => (
                <li key={each.salaryRangeId}>
                  <input
                    type="radio"
                    name="salary"
                    id={each.salaryRangeId}
                    value={each.salaryRangeId}
                    onChange={this.onChangeSalary}
                  />

                  <label htmlFor={each.salaryRangeId}>{each.label}</label>
                </li>
              ))}
            </ul>

            <hr />

            <h1>Location</h1>

            <ul>
              {locationsList.map(each => (
                <li key={each.locationId}>
                  <input
                    type="checkbox"
                    id={each.locationId}
                    value={each.locationId}
                    onChange={this.onChangeLocation}
                  />

                  <label htmlFor={each.locationId}>{each.label}</label>
                </li>
              ))}
            </ul>
          </div>

          <div className="jobs-section">
            <div>
              <input
                type="search"
                value={searchInput}
                onChange={this.onChangeSearch}
                placeholder="Search"
              />

              <button
                type="button"
                data-testid="searchButton"
                onClick={this.onClickSearch}
              >
                <BsSearch />
              </button>
            </div>

            {this.renderJobsSection()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
