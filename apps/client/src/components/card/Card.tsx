import './cardStyle.scss'

interface Iprops {
  title: string;
  description: string;
  buttonText?: string;
  onClick?: () => void;
  width?: string;
  height?: string;
  icon?: React.ReactNode;
}

const Card = ({ title, description, buttonText, onClick, width, height, icon }: Iprops) => {
  return (
    <div
      className='card'
      style={{ width, height }}
    >
      <h1>{title}</h1>
      <span className='card-accent' />
      <p>{description}</p>
      {
        buttonText && onClick &&
        <button onClick={onClick}>
          {buttonText}
        </button>
      }
      <div className='card-icon'>{icon}</div>
    </div>
  )
}

export default Card
