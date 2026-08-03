import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Chat from "./pages/Chat";

function App() {
  return (
      <MainLayout>
            <Routes>
                    <Route path="/" element={<Home />} />
                            <Route path="/chat" element={<Chat />} />
                                  </Routes>
                                      </MainLayout>
                                        );
                                        }

                                        export default App;