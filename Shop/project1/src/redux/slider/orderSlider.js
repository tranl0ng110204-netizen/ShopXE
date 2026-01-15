import { createSlice } from "@reduxjs/toolkit";

const initialState = {
        orderid :'',
        orderItems:[],
        orderSelectedItems:[],
        shippingAdress :{},
        paymentMethod:"",
        itemsPrice:0,
        shippingPrice:0,
        taxPrice:0,
        totalPrice:0,
        user:"",
        isPaid:false,
        paidAt:'',
        isDelivered:false,
        deliverAt:""
}

export const OrderSlider = createSlice({
    name:"order",
    initialState,
    reducers:{
        addOrder:(state,action) =>{
            const {orderItem} = action.payload
            const item = state?.orderItems?.find((i)=>i?.product === orderItem.product)
            if(item){
                item.amount += orderItem?.amount
            }
            else{
                state.orderItems.push(orderItem)
                
            }
            
        },
        removeLogOut: (state,action)=>{
            state.orderItems = []
        },
        
        increaseAmount:(state,action) =>{
            const {productID} = action.payload
            const item = state?.orderItems?.find((i) => i?.product === productID)
            if(!item) {
                return
            }
            item.amount +=1
            const selectedItem = state?.orderSelectedItems?.find((i) => i?.product === productID )
            if(selectedItem){
                    selectedItem.amount = item.amount
            }
            


        },
        descreaseAmount:(state,action) =>{
            const {productID} = action.payload
            const item = state?.orderItems?.find((i) => i?.product === productID)
            if(!item){
                return
            }
            item.amount--
            const selectedItems = state?.orderSelectedItems?.find((i) => i?.product === productID )
            if(selectedItems){
                selectedItems.amount = item.amount
            }
           
          
        },


         removeOrder:(state,action) =>{
            const {productID} = action.payload
            const item = state?.orderItems?.filter((i)=>i?.product !== productID)
            const selectedItems = state?.orderSelectedItems?.find((i) => i?.product !== productID )
            state.orderItems = item
            state.orderSelectedItems = selectedItems
            
        },
        removeAllOrders:(state,action) =>{
            const {checkList} = action.payload
            const items = state?.orderItems?.filter((i) =>!checkList.includes(i.product) )
            const selectdItems = state?.orderSelectedItems?.filter((i) => !checkList.includes(i.product))
            state.orderItems = items
            state.orderSelectedItems = selectdItems
        }
        ,
        selectedOrder:(state,action) =>{
            const {checkList} = action.payload
            const orderSelected = []
            state.orderItems.forEach((item) =>{
                if(checkList.includes(item.product)){
                   orderSelected.push(item)
                }
            })
            state.orderSelectedItems = orderSelected
            console.log('select',state,action)
        },
        setOrderID:(state,action) =>{
            state.orderid = action.payload
        },
        clearOrderID:(state) =>{
            state.orderid = ''
        }

    }
})

export const {addOrder,removeLogOut,increaseAmount,descreaseAmount,removeOrder,removeAllOrders,selectedOrder,setOrderID,clearOrderID} = OrderSlider.actions

export default OrderSlider.reducer