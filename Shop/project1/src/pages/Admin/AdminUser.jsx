import { useState, useRef} from "react";
import DrawerUserComponent from "../../component/Drawer/DrawerUser";
import ModalDelete from "../../component/ModalDelete/ModalDelete";
import { EditOutlined,DeleteOutlined,SearchOutlined} from '@ant-design/icons';
import Highlighter from 'react-highlight-words';
import * as UserService from "../../service/UserSevice"
import "../Admin/Admin.css"

import * as XLSX from 'xlsx'

import {Table, Space,Button,Input} from 'antd';
import { useQuery,useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { useMutation } from "@tanstack/react-query";
function AdminUser(){


    const user = useSelector((state)=> state.user)

    
        //============================ Table Search=======================
    
        const [searchText, setSearchText] = useState('');
        const [searchedColumn, setSearchedColumn] = useState('');
        const searchInput = useRef(null);
        const handleSearch = (selectedKeys, confirm, dataIndex) => {
            confirm();
            setSearchText(selectedKeys[0]);
            setSearchedColumn(dataIndex);
        };
        const handleReset = clearFilters => {
            clearFilters();
            setSearchText('');
        };
        const getColumnSearchProps = dataIndex => ({
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
            <div style={{ padding: 8 }} onKeyDown={e => e.stopPropagation()}>
                <Input
                ref={searchInput}
                placeholder={`Search ${dataIndex}`}
                value={selectedKeys[0]}
                onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
                style={{ marginBottom: 8, display: 'block' }}
                />
                <Space>
                <Button
                    type="primary"
                    onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
                    icon={<SearchOutlined />}
                    size="small"
                    style={{ width: 90 }}
                >
                    Search
                </Button>
                <Button
                    onClick={() => clearFilters && handleReset(clearFilters)}
                    size="small"
                    style={{ width: 90 }}
                >
                    Reset
                </Button>
                <Button
                    type="link"
                    size="small"
                    onClick={() => {
                    confirm({ closeDropdown: false });
                    setSearchText(selectedKeys[0]);
                    setSearchedColumn(dataIndex);
                    }}
                >
                    Filter
                </Button>
                <Button
                    type="link"
                    size="small"
                    onClick={() => {
                    close();
                    }}
                >
                    close
                </Button>
                </Space>
            </div>
            ),
            filterIcon: filtered => <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />,
            onFilter: (value, record) =>
            record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
            filterDropdownProps: {
            onOpenChange(open) {
                if (open) {
                setTimeout(() => searchInput.current?.select(), 100);
                }
            },
            },
            render: text =>
            searchedColumn === dataIndex ? (
                <Highlighter
                highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }}
                searchWords={[searchText]}
                autoEscape
                textToHighlight={text ? text.toString() : ''}
                />
            ) : (
                text
            ),
        });
    //============ User Table ============================
      const columns = [
            {
                title: 'Tên người dùng',
                dataIndex: 'name',
                key: 'name',
                render: text => <a>{text}</a>,
                sorter:(a,b) => a.name.length - b.name.length,
                 ...getColumnSearchProps('name'),
                        
            },
    
            {
                title: 'Địa chỉ',
                dataIndex: 'address',
                key: 'address',
                
            },
    
            {
                title: 'SĐT',
                dataIndex: 'phone',
                key: 'phone',

            },
    
            {
                title: 'ADMIN',
                dataIndex: 'admin',
                key: 'admin',
            },
    
            {
                title: 'Hành động',
                dataIndex: 'action',
                key: 'action',
                render: (_, record) => (
                <Space size="middle" style={{marginLeft:'10px', cursor:'pointer'}}>
                <EditOutlined onClick={showDrawer}/>
                <DeleteOutlined onClick={showModal}/>
                </Space>
                ),
            }
          
        ];

        const FetchAllUsers = async()=>{
            const res = await UserService.GetAllUsers(user?.access_token)
            console.log('users data',res)
            return res
        }

        const {data:users} = useQuery({
            queryFn:FetchAllUsers,
            queryKey:["GetAllUsers"],
            retry:3,
            retryDelay:1000


        })
        //fetch data user
        const data = users?.data?.data.map((User) =>{
            return{
                key:User?._id,
                _id:User?._id,
                name:User?.name || User?.email,
                email:User?.email,
                address:User?.address ? User?.address :"null",
                phone:User?.phone ? (User?.phone): "null",
                admin:User?.isAdmin ? (User?.isAdmin).toString().toUpperCase():"FALSE",
                image:User?.image
            }
        })
    //=====================Drawer Edit User ======================
    const [open, setOpen] = useState(false);
    const [userID,setUserID] = useState("")
        const showDrawer = () => {
            setOpen(true);
    
        };
        const onClose = () => {
            setOpen(false);
            setUserID("")
        };
    //================Modal Delete ========================
      const [isModalOpen, setIsModalOpen] = useState(false);
    const showModal = () => {
        setIsModalOpen(true);
    };
    const handleOk = () => {
        
        mutationDelete.mutate({
            id:userID,
            token:user?.access_token
        }
        )
        setIsModalOpen(false);
    };
    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const queryClient = useQueryClient()
    const mutationDelete = useMutation({
        mutationFn:({id,token}) => UserService.deleteUser(id,token),

        onSuccess:(data)=>{
            console.log("delete_user_success",data)
            alert("da xoa user thanh cong")
            queryClient.invalidateQueries(["products"])
        },
        onError:(e)=>{
            alert("co loi, vui long thu lai ")
            console.log(e)
        
        }
    })

    //============ chon Row trong Table =================
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);
    const onSelectChange = newSelectedRowKeys => {
        console.log('selectedRowKeys changed: ', newSelectedRowKeys);
        setSelectedRowKeys(newSelectedRowKeys);
    };
    const rowSelection = {
        selectedRowKeys,
        onChange: onSelectChange,
    };
   

    const ids = selectedRowKeys
        console.log('ids',ids)

    //==============Delete Many ========================
    const mutationDeleteMany = useMutation({
        mutationFn:({data,token}) => UserService.deleteManyUser(data,token),
        onSuccess:(data)=>{
            console.log("delete_many_product_success",data)
            alert("da xoa cac product thanh cong")
            setSelectedRowKeys([])
            queryClient.invalidateQueries(["users"])
        },
        onError:(e)=>{
            alert("co loi xay ra vui long thu lai")
            console.log('error',e)
        
        }

    })
    const DeleteManyHandle = () =>{
        if(rowSelection.length === 0){
            alert('vui long chon doi tuong de xoa')
            return
        }
        mutationDeleteMany.mutate({
            data:ids,
            token:user?.access_token
        })
    }

    //================= Export to Excel Tabel=============================

    const exportToExcelTable = (data) =>{
        const worksheetData = data.map(user =>({
            ID:user._id,
            Name:user.name,
            Address:user.address,
            Phone:user.phone,
            Email:user.email
        }))

        const workSheet = XLSX.utils.json_to_sheet(worksheetData)
        const workBook = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(workBook,workSheet,"Users")

        XLSX.writeFile(workBook,"User.xlsx")
    }
    

    return (
    <div className="table_component">
        <div className="btn_table">
            <Button className="btn_delete_many"
                            danger
                            disabled={selectedRowKeys.length === 0}
                            onClick={DeleteManyHandle}
                    >
                        Xóa đã chọn
            </Button>
            <Button className="btn_export" onClick={() =>exportToExcelTable(data)}>Export To Excel</Button>

        </div>
       

        
        <Table rowKey="_id"  rowSelection={rowSelection} pagination={{position:['bottomRight']}} columns={columns} dataSource={data} onRow={(record) => {
              return{
                onClick:() => {
                    setUserID(record._id)
                    console.log("userID",record._id)  
                    
                 
                }
              }
            }}/>
        <ModalDelete handleOk={handleOk} handleCancel={handleCancel} isModalOpen={isModalOpen} confirmLoading={mutationDelete.isPending}/>
        <DrawerUserComponent  onClose={onClose} open={open} showDrawer={showDrawer} id={userID}/>
    </div>
    )
}

export default AdminUser