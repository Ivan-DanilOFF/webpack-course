import { useState } from "react";
import classes from "./App.module.scss";
import { Link, Outlet } from "react-router-dom";
import AvatarPng from "@/assets/avatar.png";
import AvatarJpg from "@/assets/avatar.jpg";
import Calendar from "@/assets/calendar.svg";
import Image from "@/assets/app-image.svg";

export const App = () => {
  const [count, setCount] = useState<number>(0);
  return (
    <div data-testid={'App'}>
      <h1 data-testid={'Platform'}>PLATFORM={__PLATFORM__}</h1>
      <div>
        <img src={AvatarPng} width={100} height={100} alt="avatar" />
        <img src={AvatarJpg} width={100} height={100} alt="avatar" />
      </div>
      <div>
        <Image  width={100} height={100} color={'red'} /> 
      </div>
      <div>
        <Calendar width={100} height={100} />
      </div>
      <Link to="/about">About</Link>
      <Link to="/">Home</Link>
      <Link to="/shop">Shop</Link>
      <div>{count}</div>
      <button className={classes.btn} onClick={() => setCount(count + 1)}>
        <span className={classes.btnText}>click me</span>
      </button>
      <Outlet />
    </div>
  );
};
