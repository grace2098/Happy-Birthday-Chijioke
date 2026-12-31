import React from "react";
import "../styles/Card.css";
const Card = () => {
  return (
    <div className="cardcontainer">
      <main className="letter-page">
        <textarea
          className="letter-writing"
          aria-label="Write your letter"
          spellCheck="true"
          defaultValue={
            "Hi my Love,\n\nHope you like the song, I know you love Dave, i just hope its not too daunting.... \n\n You know, as i get older, I realize I'm not so good with words, so bear with me cause this might get diary like. You know, this is extra cause after next year, we would probably be on long distance, so anyways.....\n\n Life is really shitty, we've had cold wars, and loud ones, more or so some my fault, and yet you've stayed, I don't know why, might be poor judgement from you, but I'm forever grateful you did. We've had shitty love lives too... I won't go into details cause omo , they were bad, but we got through them, We've talked about my shitty family, and you gave so much strength when I was literally breaking down I'm forever in your debt for that... We've had shitty classes hated the lecturers and all, and shitty jobs just to hopefully get a little cash, You've fed me and I've done the same literally.. Lowkey UNN was fucking hell, still dont know how we got through it but we did....... \n\n And now, here we are, far from each other, but still together, and I hope we stay together for a very long time... I LOVE YOU BABE, I really fucking do, and some times it may seem like i don't , but I do, you are my soulmate, sadly platonic, but still... \n\n Sorry this sounds like a boyfriend type shi, but fuck that, I'm your babe. \n\n HAPPY BIRTHDAY LOVE, I really hope you have the fucking best day ever, and I hope you have a great year ahead as in the kind where it feels like rose petals are falling around youand you are in a flowy sundress type shii, and I hope we get to spend more time together, and I hope we get to make more memories together, and I hope we get to grow old together, and I hope we get to be happy together, and I hope we get to be in love together, and I hope we get to be us together, and I hope we get to be everything together, and I hope we get to be forever together.\n\n Love,\n\n Your Babe"
          }
        />
      </main>
    </div>
  );
};

export default Card;
