import "./TabButton.css"

export default function TabButton({ children, onClick, isSelected}) {

  return (
    <li>
      <button className={isSelected? "active" : undefined} onClick={onClick}>{children}</button>
    </li>
    
  );

}


// export default function TabButton({ children, isSelected, ...props}) {

//   return (
//     <li>
//       <button className={isSelected? "active" : undefined} {...props}>{children}</button>
//     </li>
//   );
  
// }

