import type {CSSProperties} from 'react';

const trails = Array.from({length: 12}, (_, index) => index * 30);

export default function DinnerFireworks({onFinished}: {onFinished: () => void}) {
  return (
    <div className="dinner-fireworks" aria-hidden="true"
      onAnimationEnd={event => {if (event.target === event.currentTarget) onFinished();}}>
      {[0, 1, 2].map(burst => (
        <span className="dinner-firework" key={burst}>
          {trails.map(angle => <i key={angle} style={{'--trail-angle': `${angle}deg`} as CSSProperties}/>)}
        </span>
      ))}
    </div>
  );
}
