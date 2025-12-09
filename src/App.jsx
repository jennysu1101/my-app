import { BrowserRouter, Routes, Route } from "react-router-dom";
import CustomerList from "./pages/CustomerList";
import CreateCustomer from "./pages/CreateCustomer";
import CreateParcel from "./pages/CreateParcel";
import TrackParcel from "./pages/TrackParcel";
import UpdateParcelStatus from "./pages/UpdateParcelStatus";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomerList />} />
        <Route path="/customer/create" element={<CreateCustomer />} />
        <Route path="/parcel/create" element={<CreateParcel />} />
        <Route path="/parcel/track" element={<TrackParcel />} />
        <Route path="/parcel/update" element={<UpdateParcelStatus />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
