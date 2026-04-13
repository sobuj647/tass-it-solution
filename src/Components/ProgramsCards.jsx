import React from "react";
import developer from "../assets/images/web-dev.jpg";

const ProgramsCards = () => {
  return (
    <div className="w-80">
      <div>
        <img className="w-full" src={developer} alt="Web Developer" />
      </div>
      <div className="flex justify-between">
        <p>ব্যাচ ১১ </p>
        <p>৫ সিট বাকি</p>
        <p>১৭ দিন বাকি</p>
      </div>
      <div>Full Stack Web Development</div>
      <div>
        <button className="btn-1 btn w-70">বিস্তারিত দেখি</button>
      </div>
    </div>
  );
};

export default ProgramsCards;