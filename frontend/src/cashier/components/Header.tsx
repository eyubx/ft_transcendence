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
    <div className="flex flex-row w-full h-full items-center justify-between px-4 gap-2">
      {/* load name of cahier man*/ }
      <div className="bg-[#440E03] w-2/5 h-[80%] text-white flex items-center justify-center font-mono font-medium "> Dazia Hamza</div> 

      {/* search bar */}
      <div className="w-2/5 h-[80%] flex justify-center items-center"></div>

      {/* profile picture  and lock Button  and notifications & refrech*/}
      <div className="bg-[#440E03] w-2/5 h-[80%] "></div>
    </div>
  );
};

