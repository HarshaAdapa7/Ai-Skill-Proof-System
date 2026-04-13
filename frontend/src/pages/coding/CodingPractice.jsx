import { useState } from "react"
import Editor from "@monaco-editor/react"
import API from "../../services/api"
import toast from "react-hot-toast"

export default function CodingPractice(){

  const [code,setCode] = useState("")
  const [output,setOutput] = useState("")
  const [problem,setProblem] = useState("")

  const fetchProblem = async () => {

    try{

      const res = await API.get("/problem/random")

      setProblem(res.data.problem)

    }catch{

      toast.error("Failed to load problem")

    }

  }

  const submitCode = async () => {

    try{

      const res = await API.post("/submission/run",{
        code:code
      })

      setOutput(res.data.result)

      toast.success("Code executed")

    }catch{

      toast.error("Execution failed")

    }

  }

  return(

    <div className="flex gap-6 h-full">

      {/* Problem Section */}

      <div className="w-1/2 bg-white p-6 rounded shadow overflow-auto">

        <h2 className="text-xl font-bold mb-4">
          Coding Problem
        </h2>

        <button
          onClick={fetchProblem}
          className="bg-indigo-600 text-white px-4 py-2 rounded mb-4"
        >
          Load Problem
        </button>

        <p className="whitespace-pre-line">
          {problem}
        </p>

      </div>

      {/* Code Editor */}

      <div className="w-1/2 flex flex-col">

        <Editor
          height="400px"
          defaultLanguage="python"
          theme="vs-dark"
          value={code}
          onChange={(value)=>setCode(value)}
        />

        <button
          onClick={submitCode}
          className="bg-green-600 text-white px-6 py-2 rounded mt-4"
        >
          Run Code
        </button>

        <div className="bg-black text-green-400 p-4 mt-4 rounded h-32 overflow-auto">

          {output}

        </div>

      </div>

    </div>

  )

}