
function AudioParamMap()
{
  return(
    <>
       <h1>i am app</h1>
       <BrowseRouter>
         <Routes>
           <Route path="/reg" element={<reg/>}/>
           <Route path="/h" element={<Home/>}/>
          </Routes>
        </BrowseRouter>
    </> 
  )
}
export default App