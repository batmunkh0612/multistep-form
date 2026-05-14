import Input from "./Input";

const StepThree = ({ handleInputValue }) => {
  return (
    <>
      <Input title="Date of birth" type="date" handleInputValue={handleInputValue}/>
      <Input title="Profile image" type="file" handleInputValue={handleInputValue}/>
      
    </>
  );
};

export default StepThree;
