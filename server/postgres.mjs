export function createPostgresAdapter(pool){
  async function transaction(callback){
    const client=await pool.connect();let discard=false;
    try{
      await client.query('BEGIN');
      await client.query('SET LOCAL search_path TO fieldiq, public');
      const result=await callback({query:(sql,params=[])=>client.query(sql,params)});
      await client.query('COMMIT');return result;
    }catch(error){try{await client.query('ROLLBACK');}catch{discard=true;}throw error;}
    finally{client.release(discard);}
  }
  return {kind:'PostgreSQL remoto',query:(sql,params=[])=>transaction(tx=>tx.query(sql,params)),transaction,close:()=>pool.end()};
}
