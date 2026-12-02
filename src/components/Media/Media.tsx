interface IMedia {
  media: string;
  description: string;
}

const Media = ({ media, description }: IMedia) => {
  const imgType =
    media.endsWith("jpg") || media.endsWith("jpeg") || media.endsWith("png");
  const videoType = media.endsWith("mp4");
  return (
    <div className="media">
      {imgType && <img className="media-image" src={media} alt={description} />}
      {videoType && <video src={media} controls muted />}
    </div>
  );
};

export default Media;
