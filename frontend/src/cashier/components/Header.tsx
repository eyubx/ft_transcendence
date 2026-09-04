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
    <div className="flex w-full flex-wrap items-center justify-between gap-3 p-3 sm:gap-4 sm:p-4 lg:flex-nowrap lg:px-6 lg:py-3">
      {/* load name of cahier man*/ }
      <div className="min-w-0 flex-1 items-center font-mono font-medium text-white "><ChaierName/></div>


      {/* profile picture  and lock Button  and notifications & refrech*/}
      <div className="flex w-full min-w-0 items-center justify-end gap-2 rounded-lg bg-[#F4EDE3] px-0 sm:gap-3 lg:w-auto lg:px-2">
        <ButtonsHeader/>
        <ImageUser/>
      </div>
    </div>
  );
};

