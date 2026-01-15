import Model_Input from "../../component/Modal_Input/Modal_Input"
import DrawerProductComponent from "../../component/Drawer/DrawerProduct"
import ModalDelete from "../../component/ModalDelete/ModalDelete";
import {Table, Space} from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Input} from 'antd';
import Highlighter from 'react-highlight-words';
import "../Admin/Admin.css"

import * as XLSX from 'xlsx'


import { useState, useRef } from 'react';
import { useSelector } from "react-redux";
import { EditOutlined,DeleteOutlined} from '@ant-design/icons';
import { useQueryClient,useQuery,useMutation } from '@tanstack/react-query';
import * as ProductService from "../../service/ProductService"


function AdminProduct(){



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


    

    //==========================product table==================
    const columns = [
        {
            title: 'Tên sản phẩm',
            dataIndex: 'name',
            key: 'name',
            render: text => <a>{text}</a>,
            sorter:(a,b) => a.name.length - b.name.length,
             ...getColumnSearchProps('name'),
         
          
            
        },

        {
            title: 'Kiểu loại',
            dataIndex: 'type',
            key: 'type',
            
        },

        {
            title: 'Giá',
            dataIndex: 'price',
            key: 'price',
            sorter:(a,b) => a.price - b.price,
            showSorterTooltip:{target :'full-header'},

            filters:[
                {
                    text:'>=500',
                    value : '>='
                },
                {
                    text:'<=500',
                    value: "<="
                },
            ],
            filterDropdownProps: {
                className: 'custom-price-filter'
            },
            onFilter:(value,record) => {
                if(value === '>='){
                    return record.price >=500
                }
                return record.price <=500
            }
            
        },

        {
            title: 'Số lượng',
            dataIndex: 'countStock',
            key: 'countStock',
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
    
    const FectchAllProduct = async() =>{
            const res = await  ProductService.GetAllProduct()   
            console.log(res)
            return res
        }
    const {data:products} = useQuery(
        {
            queryKey:["GetProducts"],
            queryFn:FectchAllProduct,
            retry:3,
            retryDelay:1000

        }
    )
        
    const data = products?.data?.data.map((product)=>{
        return{
        key:product._id,
        _id:product._id,
        name:product.name,
        type:product.type,
        price:product.price,
        countStock:product.countStock, 
        
        }
    })
    //modal Input tach rieng 

    //=========================================================

    // Drawer Table
    
    const [open, setOpen] = useState(false);
    const [productID,setProductID] = useState("")
    const showDrawer = () => {
        setOpen(true);

    };
    const onClose = () => {
        setOpen(false);
        setProductID("")
    };


    //============================== Modal Delete ============================
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const showModal = () => {
        setIsModalOpen(true);
    };
    const handleOk = () => {
        
        mutation.mutate({
            id:productID,
            token:user?.access_token
        }
        )
        setIsModalOpen(false);
    };
    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const user = useSelector((state)=>state.user)
    const queryClient = useQueryClient()

    const mutation = useMutation({
        mutationFn:({id,token}) => ProductService.DeleteProduct(id,token),

        onSuccess:(data)=>{
        
        console.log("delete_product_success",data)
        alert("da xoa product thanh cong")
        queryClient.invalidateQueries(["products"])
        },
        onError:()=>{
            alert("ban can dang nhap de cap nhat")
        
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
    const mutationDeleteMany =  useMutation({
        mutationFn:({data,token}) => ProductService.DeleteManyProduct(data,token),
        onSuccess:(data)=>{
            console.log("delete_many_product_success",data)
            alert("da xoa cac product thanh cong")
            setSelectedRowKeys([])
            queryClient.invalidateQueries(["products"])
        },
        onError:()=>{
            alert("co loi xay ra vui long thu laij")
        
        }
    })
    const DeleteManyHandle = () =>{

        if(rowSelection.length<=0){
            alert('vui long chon 1 doi tuong de xoa')
            return
        }
        mutationDeleteMany.mutate({
            data:ids,
            token:user?.access_token
        })
    }

     //================= Export to Excel Tabel=============================
    
        const exportToExcelTable = (data) =>{
            const worksheetData = data.map(product =>({

                Name:product.name,
                Type:product.type,
                Price:product.price,
                CountStock:product.countStock, 
            }))
    
            const workSheet = XLSX.utils.json_to_sheet(worksheetData)
            const workBook = XLSX.utils.book_new()
            XLSX.utils.book_append_sheet(workBook,workSheet,"Products")
    
            XLSX.writeFile(workBook,"Product.xlsx")
        }
        


    return (
    <div className="table_component">
        <div className="btn_table">
            <Button
                className="btn_delete_many"
                danger
                disabled={selectedRowKeys.length === 0}
                onClick={DeleteManyHandle}
                >
                Xóa đã chọn
            </Button>
            <Button className="btn_export" onClick={() =>exportToExcelTable(data)}>Export To Excel</Button>

        </div>
       
        
        <Table rowKey="_id" rowSelection={rowSelection} showSorterTooltip={{ target: 'sorter-icon' }} columns={columns} dataSource={data} onRow={(record) => {
              return{
                onClick:() => {
                    setProductID(record._id)
                    console.log("productID",record._id)  
                    
                 
                }
              }
            }} />
        <Model_Input/>
        <ModalDelete handleOk={handleOk} handleCancel={handleCancel} isModalOpen={isModalOpen} confirmLoading={mutation.isPending}/>


        <DrawerProductComponent onClose={onClose} open={open} showDrawer={showDrawer} id={productID}/>
    
    </div>
    )
}

export default AdminProduct