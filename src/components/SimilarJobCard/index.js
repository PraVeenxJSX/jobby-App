import {FaStar, FaMapMarkerAlt} from 'react-icons/fa'

import {BsBriefcaseFill} from 'react-icons/bs'

const SimilarJobCard = props => {
  const {job} = props

  return (
    <li>
      <img src={job.companyLogoUrl} alt="similar job company logo" />

      <h1>{job.title}</h1>

      <p>
        <FaStar />
        {job.rating}
      </p>

      <h1>Description</h1>

      <p>{job.jobDescription}</p>

      <p>
        <FaMapMarkerAlt />
        {job.location}
      </p>

      <p>
        <BsBriefcaseFill />
        {job.employmentType}
      </p>
    </li>
  )
}

export default SimilarJobCard
