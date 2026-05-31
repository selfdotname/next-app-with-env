import "dotenv/config"

const Page = () => {
  console.log("ENV: ", process.env.MY_VAR)
  return (
    <div>Hello Next</div>
  )
}

export default Page