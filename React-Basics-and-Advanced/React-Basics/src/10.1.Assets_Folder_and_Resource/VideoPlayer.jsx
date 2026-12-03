import React from "react";
import ReactPlayer from "react-player";
import SampleVideo from "../assets/SampleVideo.mov";

function VideoPlayer() {
  //   const videoSrc = "https://www.youtube.com/watch?v=T8TZQ6k4SLE";
  const videoSrc = SampleVideo;

  return (
    <div>
      <ReactPlayer src={videoSrc} controls />
      <ReactPlayer
        src={videoSrc}
        playing={true} // auto play
        volume={0.5}
        controls
      />
    </div>
  );

  // return <ReactPlayer src="https://www.youtube.com/watch?v=T8TZQ6k4SLE" controls />;
}

export default VideoPlayer;
