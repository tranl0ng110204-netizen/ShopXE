import { Modal } from "antd"

function ModalDelete({isModalOpen,handleOk,handleCancel,confirmLoading}){
   

    return(
        <>
            <Modal
                title="Xóa khỏi danh sách"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
                confirmLoading={confirmLoading}
            >
                <h2>Bạn muốn xóa đối tượng này không này không ? </h2>
            </Modal>
        </>
    )
}

export default ModalDelete