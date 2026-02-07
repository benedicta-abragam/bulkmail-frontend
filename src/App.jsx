import { useState } from "react"
import axios from "axios"
import * as XLSX from "xlsx"
function App() {

  const [msg, setmsg] = useState("")
  const [status, setstatus] = useState(false)
  const [emaillist, setemaillist] = useState([])
  const handleChange = (evt) => {
    setmsg(evt.target.value)
  }

  const handlefiles = (evt) => {
    const file = evt.target.files[0]


    const reader = new FileReader()

    reader.onload = (evt) => {
      const data = evt.target.result

      const workbook = XLSX.read(data, { type: 'array' })
      const sheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetName]
      console.log(worksheet)

      const emaillist = XLSX.utils.sheet_to_json(worksheet, { header: 'A' })
       const totalemail = emaillist.map(function(item){
        return item.A
       })
        console.log(totalemail)
        setemaillist(totalemail)
    }

    reader.readAsArrayBuffer(file)

  }
  const send = () => {
    setstatus(true)
    axios.post("http://localhost:8000/sendmail", { msg: msg, emaillist: emaillist }).then((data) => {
      if (data.data === true) {
        alert("Mail sent Succeccfully")
        setstatus(false)
      } else {
        alert("Failed to sent Mail")
      }
    })

  }
  return (
    <div>
      <div className="top-head">
        <h1>Bulkmail</h1>
      </div>

      <div className="head">
        <p>We can help your business with sending multiple emails at once</p>
      </div>

      <div className="sub-head">
        <p>Drag and Drop</p>
      </div>

      <div className="textarea">
        <textarea onChange={handleChange} value={msg} id="textbox" placeholder="Enter your email text..."></textarea>
      </div>

      <div className="filechoose">
        <input type="file" onChange={handlefiles} />
      </div>

      <div className="count">
        <p> Total Emails in the file :{emaillist.length}</p>
        <button onClick={send}> {status ? "Sending.." : "Send"}</button>
      </div>

      <div className="emt-1">

      </div>
      <div className="emt-2">

      </div>

    </div>
  )
}

export default App
