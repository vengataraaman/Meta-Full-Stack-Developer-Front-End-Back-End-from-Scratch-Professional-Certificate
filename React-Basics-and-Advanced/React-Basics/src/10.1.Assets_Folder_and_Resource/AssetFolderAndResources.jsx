import React from "react";
import logo from "../assets/vite.svg";
import VideoPlayer from "./VideoPlayer";
import AudioPlayer from "./AudioPlayer";

function AssetFolderAndResources() {
  return (
    <div>
      <div>AssetFolderAndResources</div>

      {/* Doesnot not work in React with Vite  */}
      {/* <img src={require("../assets/vite.svg")} alt="A pic of react" /> */}

      <img src={new URL("../assets/react.svg", import.meta.url).href} alt="A pic of react" />
      <img src={logo} alt="A pic of react" />

      <div>
        <img height={200} width={100} src={logo} alt="A pic of react" />
      </div>
      <VideoPlayer />
      <AudioPlayer />
    </div>
  );
}

export default AssetFolderAndResources;

// https://www.npmjs.com/package/react-player

// https://github.com/CookPete/react-player
