import { Table } from 'antd';


function TableForm({columns,data}){
    return(
        <div>
              <Table columns={columns} dataSource={data} />
        </div>
       
    )
}

export default TableForm