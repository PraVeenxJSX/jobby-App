import {Component} from 'react'
import Cookies from 'js-cookie'

import {FaStar, FaMapMarkerAlt, FaExternalLinkAlt} from 'react-icons/fa'

import {BsBriefcaseFill} from 'react-icons/bs'

import Header from '../Header'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'
import SimilarJobCard from '../SimilarJobCard'

import './index.css'

const apiStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    similarJobs: [],
    status: apiStatus.initial,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({
      status: apiStatus.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')

    const {match} = this.props
    const {id} = match.params

    const url = `https://apis.ccbp.in/jobs/${id}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()

      const updatedJob = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        id: data.job_details.id,
        jobDescription: data.job_details.job_description,
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,

        title: data.job_details.title,

        skills: data.job_details.skills.map(each => ({
          imageUrl: each.image_url,
          name: each.name,
        })),

        lifeAtCompany: {
          description: data.job_details.life_at_company.description,

          imageUrl: data.job_details.life_at_company.image_url,
        },
      }

      const updatedSimilarJobs = data.similar_jobs.map(each => ({
        id: each.id,
        title: each.title,
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        jobDescription: each.job_description,
        location: each.location,
        rating: each.rating,
      }))

      this.setState({
        jobDetails: updatedJob,
        similarJobs: updatedSimilarJobs,
        status: apiStatus.success,
      })
    } else {
      this.setState({
        status: apiStatus.failure,
      })
    }
  }

  renderSuccessView = () => {
    const {jobDetails, similarJobs} = this.state

    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      title,
      skills,
      lifeAtCompany,
    } = jobDetails

    return (
      <div className="job-details-container">
        <div className="job-card-details">
          <div className="company-section">
            <img src={companyLogoUrl} alt="job details company logo" />

            <div>
              <h1>{title}</h1>

              <p>
                <FaStar />
                {rating}
              </p>
            </div>
          </div>

          <div className="location-section">
            <div>
              <p>
                <FaMapMarkerAlt />
                {location}
              </p>

              <p>
                <BsBriefcaseFill />
                {employmentType}
              </p>
            </div>

            <p>{packagePerAnnum}</p>
          </div>

          <hr />

          <div className="description-row">
            <h1>Description</h1>

            <a href={companyWebsiteUrl} target="_blank" rel="noreferrer">
              Visit
              <FaExternalLinkAlt />
            </a>
          </div>

          <p>{jobDescription}</p>

          <h1>Skills</h1>

          <ul className="skills-list">
            {skills.map(skill => (
              <li key={skill.name}>
                <img src={skill.imageUrl} alt={skill.name} />

                <p>{skill.name}</p>
              </li>
            ))}
          </ul>

          <h1>Life at Company</h1>

          <div className="life-company">
            <p>{lifeAtCompany.description}</p>

            <img src={lifeAtCompany.imageUrl} alt="life at company" />
          </div>
        </div>

        <h1>Similar Jobs</h1>

        <ul className="similar-jobs">
          {similarJobs.map(job => (
            <SimilarJobCard key={job.id} job={job} />
          ))}
        </ul>
      </div>
    )
  }

  renderView = () => {
    const {status} = this.state

    switch (status) {
      case apiStatus.success:
        return this.renderSuccessView()

      case apiStatus.failure:
        return <FailureView retry={this.getJobDetails} />

      case apiStatus.inProgress:
        return <LoaderView />

      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />

        {this.renderView()}
      </>
    )
  }
}

export default JobItemDetails
