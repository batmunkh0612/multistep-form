import Input from "./Input";

const StepOne = ({ handleInputValue }) => {
  
  return (
    <>
      <Input title="First name" handleInputValue={handleInputValue} />
      <Input title="Last name" handleInputValue={handleInputValue} />
      <Input title="Username" handleInputValue={handleInputValue}/>
    </>
  );
};

export default StepOne;
