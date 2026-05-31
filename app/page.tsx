import "dotenv/config"

const Page = () => <>{process.env.MY_VAR ? <div>ENV VAR: {process.env.MY_VAR}</div> : <div>ENV not detected</div>}</>

export default Page