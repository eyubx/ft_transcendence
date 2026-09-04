import {ChaierName , ButtonsHeader , ImageUser }from "@/cashier/components/cashierData"
// import { SearchIcon } from "lucide-react"

// import {
//   Field
// } from "@/app/components/ui/field"
// import {
//   InputGroup,
//   InputGroupAddon,
//   InputGroupInput,
// } from "@/app/components/ui/input-group"

//Search bar component
// export function InputGroupInlineStart() {
//   return (
//     <Field className="max-w-sm">
//       <InputGroup className="bg-[#ffffff] font-geist has-[[data-slot=input-group-control]:focus-visible]:border-input has-[[data-slot=input-group-control]:focus-visible]:ring-0">
//         <InputGroupInput id="inline-start-input" placeholder="Search ingredients, suppliers or purchase order..." />
//         <InputGroupAddon align="inline-start">
//           <SearchIcon className="text-muted-foreground" />
//         </InputGroupAddon>
//       </InputGroup>
//     </Field>
//   )
// }


export default function HeaderLayout() {
  return (
    <div className="flex flex-row w-full items-center justify-between pb-2 pt-2 gap-2 ">
      {/* load name of cahier man*/ }
      <div className=" w-1/2  text-white flex   items-center  font-mono font-medium "><ChaierName/></div> 


      {/* profile picture  and lock Button  and notifications & refrech*/}
      <div className="  w-1/2  flex flex-row  items-center justify-end gap-4  rounded-lg bg-[#F4EDE3] px-2">
        <ButtonsHeader/>
        <ImageUser/>
      </div>
    </div>
  );
};

