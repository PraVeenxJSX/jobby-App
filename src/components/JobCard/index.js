import {Link} from 'react-router-dom'

import {FaStar, FaMapMarkerAlt} from 'react-icons/fa'

import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const JobCard = props => {
  const {jobDetails} = props

  const {
    id,
    companyLogoUrl,
    employmentType,
    packagePerAnnum,
    location,
    rating,
    title,
    jobDescription,
  } = jobDetails

  return (
    <Link to={`/jobs/${id}`}>
      <li className="job-card">
        <div>
          <img src={companyLogoUrl} alt="company logo" />

          <div>
            <h1>{title}</h1>

            <p>
              <FaStar />
              {rating}
            </p>
          </div>
        </div>

        <div>
          <p>
            <FaMapMarkerAlt />
            {location}
          </p>

          <p>
            <BsBriefcaseFill />
            {employmentType}
          </p>

          <p>{packagePerAnnum}</p>
        </div>

        <hr />

        <h1>Description</h1>

        <p>{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobCard
