import {McpServer} from "@modelcontextprotocol/sdk/server/mcp.js";
import {StdioServerTransport} from "@modelcontextprotocol/sdk/server/stdio.js";
import {z} from "zod";
const server=new McpServer({name:"urbancart-mcp",version:"1.0.0"});
const base=process.env.BACKEND_URL||"http://localhost:5000/api";
const key=process.env.MCP_AGENT_API_KEY;
async function call(path,method="GET",body){if(!key)throw new Error("MCP_AGENT_API_KEY is not configured");const r=await fetch(`${base}${path}`,{method,headers:{"Content-Type":"application/json","x-api-key":key},body:body?JSON.stringify(body):undefined});const data=await r.json();if(!r.ok)throw new Error(data.message||`Backend returned ${r.status}`);return data}
server.tool("get_products","List products from UrbanCart.",{},async()=>({content:[{type:"text",text:JSON.stringify(await call("/agent/products"))}]}));
server.tool("get_inventory","Read current inventory quantities.",{},async()=>({content:[{type:"text",text:JSON.stringify(await call("/agent/inventory"))}]}));
server.tool("get_sales","Read recent sales records.",{},async()=>({content:[{type:"text",text:JSON.stringify(await call("/agent/sales"))}]}));
server.tool("get_product_by_id","Get a product by its MongoDB ID.",{id:z.string()},async({id})=>({content:[{type:"text",text:JSON.stringify(await call(`/agent/products/${encodeURIComponent(id)}`))}]}));
const transport=new StdioServerTransport();await server.connect(transport);
