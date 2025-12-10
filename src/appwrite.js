// import { Client, Databases, Query } from "appwrite";
import { Client, TablesDB, Account } from "appwrite";

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;

const client = new Client()
        .setEndpoint('https://fra.cloud.appwrite.io/v1')
        .setProject(PROJECT_ID);

// const database = new Databases(DATABASE_ID);
const account = new Account(client);
const tablesDB = new TablesDB(client);

export const updateSearchCount = async (searchTerm, movie) => {
    try {
        const result = await database.listDocuments(DATABASE_ID,'metrics',[
            Query.equal('searchTerm',searchTerm)
        ])
    } catch (error) {
        console.log(error);
    }
}