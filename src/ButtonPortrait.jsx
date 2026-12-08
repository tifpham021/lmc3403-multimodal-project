import mayaPortrait from './assets/maya.png';
import robotPortrait from './assets/robot.png';

export default function ButtonPortrait({ channel, selected = false }) {
  return (
    <span className="button-portrait" aria-hidden="true">
      <img src={channel === 'maya' ? mayaPortrait : robotPortrait} alt="" width="34" height="34" />
      {selected && <span className="button-portrait__check">✓</span>}
    </span>
  );
}
