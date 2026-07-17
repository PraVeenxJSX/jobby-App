import './index.css'

const FiltersGroup = props => {
  const renderEmploymentTypesList = () => {
    const {employmentTypesList, changeEmploymentType} = props
    return (
      <ul className="filter-list">
        {employmentTypesList.map(eachType => (
          <li className="list-item" key={eachType.employmentTypeId}>
            <input
              type="checkbox"
              id={eachType.employmentTypeId}
              onChange={() => changeEmploymentType(eachType.employmentTypeId)}
            />
            <label className="list-label" htmlFor={eachType.employmentTypeId}>
              {eachType.label}
            </label>
          </li>
        ))}
      </ul>
    )
  }

  const renderSalaryRangesList = () => {
    const {salaryRangesList, changeSalaryRange, activeSalaryRangeId} = props
    return (
      <ul className="filter-list">
        {salaryRangesList.map(eachRange => (
          <li className="list-item" key={eachRange.salaryRangeId}>
            <input
              type="radio"
              id={eachRange.salaryRangeId}
              name="salary"
              checked={activeSalaryRangeId === eachRange.salaryRangeId}
              onChange={() => changeSalaryRange(eachRange.salaryRangeId)}
            />
            <label className="list-label" htmlFor={eachRange.salaryRangeId}>
              {eachRange.label}
            </label>
          </li>
        ))}
      </ul>
    )
  }

  const renderLocationsList = () => {
    const {locationsList, changeLocation} = props
    return (
      <ul className="filter-list">
        {locationsList.map(eachLocation => (
          <li className="list-item" key={eachLocation.locationId}>
            <input
              type="checkbox"
              id={eachLocation.locationId}
              onChange={() => changeLocation(eachLocation.locationId)}
            />
            <label className="list-label" htmlFor={eachLocation.locationId}>
              {eachLocation.label}
            </label>
          </li>
        ))}
      </ul>
    )
  }

  const {searchInput} = props

  return (
    <div className="filters-group-container">
      <hr className="separator" />
      <h1 className="profile-heading">Type of Employment</h1>
      {renderEmploymentTypesList()}
      <hr className="separator" />
      <h1 className="profile-heading">Salary Range</h1>
      {renderSalaryRangesList()}
      <hr className="separator" />
      <h1 className="profile-heading">Location</h1>
      {renderLocationsList()}
      <hr className="separator" />
    </div>
  )
}

export default FiltersGroup
