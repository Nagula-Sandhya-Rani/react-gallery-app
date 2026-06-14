import './index.css'

const ThumbnailItem = props => {
  const {imageDetails, onClickImage, isActive} = props
  const {thumbnailUrl, thumbnailAltText, imageUrl} = imageDetails

  const activeThumbnail = isActive ? 'change-btn' : ''

  const changeImage = () => {
    onClickImage(imageUrl)
  }
  return (
    <li className="list">
      <button className="button" type="button" onClick={changeImage}>
        <img
          className={`thumbnail-image ${activeThumbnail}`}
          src={thumbnailUrl}
          alt={thumbnailAltText}
        />
      </button>
    </li>
  )
}

export default ThumbnailItem
