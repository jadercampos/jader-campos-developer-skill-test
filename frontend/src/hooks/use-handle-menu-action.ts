import { menuItemTexts } from '../constants';
import {
  useResendPwdSetupLinkMutation,
  useResendVerificationEmailMutation,
  useResetPwdMutation
} from '@/domains/auth/api';
import { useHandleNoticeStatusMutation } from '@/domains/notice/api';
import { useHandleStaffStatusMutation } from '@/domains/staff/api';
import { useReviewStudentStatusMutation, useDeleteStudentMutation } from '@/domains/student/api';

export const useHandleMenuAction = () => {
  const [handleStaffStatus] = useHandleStaffStatusMutation();
  const [handleStudentStatus] = useReviewStudentStatusMutation();
  const [deleteStudent] = useDeleteStudentMutation();
  const [resendVerificationEmail] = useResendVerificationEmailMutation();
  const [resendPwdSetupLink] = useResendPwdSetupLinkMutation();
  const [resetPwd] = useResetPwdMutation();
  const [handleNoticeStatus] = useHandleNoticeStatusMutation();

  const handleAction = async (menuItemValue: string, selectedId: number) => {
    console.log('🔍 DEBUG: handleAction called with:', { menuItemValue, selectedId });
    
    const actionHandlers: {
      [key in keyof typeof menuItemTexts]: () => Promise<{ message: string }>;
    } = {
      ENABLE_STAFF_STATUS: () => handleStaffStatus({ id: selectedId, status: true }).unwrap(),
      DISABLE_STAFF_STATUS: () => handleStaffStatus({ id: selectedId, status: false }).unwrap(),
      ENABLE_STUDENT_STATUS: () => handleStudentStatus({ id: selectedId, status: true }).unwrap(),
      DISABLE_STUDENT_STATUS: () => handleStudentStatus({ id: selectedId, status: false }).unwrap(),
      DELETE_STUDENT: () => {
        console.log('🔍 DEBUG: DELETE_STUDENT action handler called');
        return deleteStudent({ id: selectedId }).unwrap();
      },
      RESEND_VERIFICATION_EMAIL_TO_USER: () =>
        resendVerificationEmail({ userId: selectedId }).unwrap(),
      RESEND_PWD_LINK_EMAIL_TO_USER: () => resendPwdSetupLink({ userId: selectedId }).unwrap(),
      RESET_USER_PWD: () => resetPwd({ userId: selectedId }).unwrap(),
      APPROVE_NOTICE: () => handleNoticeStatus({ id: selectedId, status: 5 }).unwrap(),
      REJECT_NOTICE: () => handleNoticeStatus({ id: selectedId, status: 4 }).unwrap(),
      DELETE_NOTICE: () => handleNoticeStatus({ id: selectedId, status: 6 }).unwrap(),
      DELETE_NOTICE_BY_SELF: () => handleNoticeStatus({ id: selectedId, status: 3 }).unwrap()
    };

    console.log('🔍 DEBUG: Available action handlers:', Object.keys(actionHandlers));
    console.log('🔍 DEBUG: Requested action:', menuItemValue);
    
    if (actionHandlers[menuItemValue]) {
      console.log('🔍 DEBUG: Action handler found, executing...');
      return await actionHandlers[menuItemValue]();
    } else {
      console.log('❌ DEBUG: No action handler found for:', menuItemValue);
    }
    return null;
  };

  return { handleAction };
};
