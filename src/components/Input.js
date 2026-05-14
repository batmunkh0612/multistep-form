/** biome-ignore-all lint/a11y/noLabelWithoutControl: <explanation> */

const Input = ({ title, type, handleInputValue}) => {
    const handleOnChange = (event) => {
      handleInputValue(event.target.value, title)
    }
    return (
       <div>
         <label className="text-[#334155] text-[14px] font-semibold">{title} <span className="text-[#E14942]">*</span></label>       
         <input onChange={handleOnChange} type={type} className="p-3 rounded-lg border border-[#CBD5E1] w-full text-[#121316]" />
       </div>
    )
}

export default Input