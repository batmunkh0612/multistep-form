import Input from "./Input";

const StepTwo = ({ handleInputValue }) => {
  return (
    <>
      <Input title="Email" type="email" handleInputValue={handleInputValue} />
      <Input title="Phone number" handleInputValue={handleInputValue} />
      <Input title="Password" type="password" handleInputValue={handleInputValue} />
      <Input title="Confirm password"  type="password" handleInputValue={handleInputValue}/>
    </>
  );
};

export default StepTwo;
