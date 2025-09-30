import https from "node:https";

const BS = "https://jsonplaceholder.typicode.com";

function JSONGetter(p,cbk){
  https.get(BS+p,(rst) =>{
    let dta = "";
    rst.on("data",(cnk)=>(dta += cnk));
    rst.on("end",() =>{
      try{
        const jsn = JSON.parse(dta);
        cbk(null,jsn);
      } catch(e){
        cbk(e);
      }
    });
  }).on("error",(e)=>cbk(e));
}

function getSortPostsByLengthOfTitle(cbk) {
  JSONGetter("/posts", (e, po) => {
    if (e) return cbk(e);

    const srt = po.sort((p1, p2) => p2.title.length - p1.title.length);
    cbk(null, srt);
  });
}

function getSortCommentsByAuthorName(cbk){
  JSONGetter("/comments",(e,cmt)=>{
    if(e) return cbk(e);
    const srt = cmt.sort((cmt1,cmt2)=>cmt1.email.localeCompare(cmt2.email));
    cbk(null,srt)
  });
}

function JSONFetcher(p){
  return fetch(BS+p).then((rs)=>{
    if(!rs.ok) throw new Error('Error`HTTP error!');
    return rs.json();
  });
}

function getOnlyRequiredInfoAboutUsers(){
  return JSONFetcher("/users").then((usr)=>
  usr.map(({id,name,username,email,phone})=>({
    id,
    name,
    username,
    email,
    phone
  }))
);
}

  function getOnlyNotCompletedTasks(){
    return JSONFetcher("/todos").then((td)=>
    td.filter((s)=>!s.completed)
  );
  }


  async function getSortPostsByLengthOfTitleNew(){
    const po = await JSONFetcher("/posts");
    return po.sort((p1, p2) => p2.title.length - p1.title.length);
  }
  async function getSortCommentsByAuthorNameNew() {
    const cmt = await JSONFetcher("/comments");
    return cmt.sort((c1, c2) => c1.email.localeCompare(c2.email));
  }

    async function getOnlyRequiredInfoAboutUsersNew() {
      const usr = await JSONFetcher("/users");
      return usr.map(({ id, name, username, email, phone }) => ({
        id,
        name,
        username,
        email,
        phone,
      }));
    }
    

    async function getOnlyNotCompletedTasksNew() {
        const td = await JSONFetcher("/todos");
        return td.filter((s) => !s.completed);
    }
   
