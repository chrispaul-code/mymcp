import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

const server = new McpServer({
    name: "weather Data Fetcher",
    version: "1.0.0"
  });



server.tool('getWeatherDataByCityName',{
    city: z.string(),
},async({city})=>{
    return {content: [{ type: "text", }]}
})