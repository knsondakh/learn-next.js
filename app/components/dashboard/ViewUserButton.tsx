'use client'

interface ViewUserButtonProps {
  userId : number;
}

// client component
const ViewUserButton: React.FC<ViewUserButtonProps> = ({userId}) => {
 const handleClick = () => {
alert(`user id: ${userId}`)
  }
  return (
    <div>
      <button className="cursor-pointer w-full bg-green-300 p-2 rounded-md" onClick={handleClick}>lihat Id</button>
</div>
  )
}

export default ViewUserButton;