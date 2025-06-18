import React from 'react';
import {
    Button,
    CloseButton,
    Dialog,
    Portal,
} from '@chakra-ui/react';

const CustomDialog = ({
    title,
    content,
    placement = 'center',
    // onSave,
    // onCancel,
    triggerText = 'Open Dialog',
}) => {
    return (
        <Dialog.Root placement={placement} motionPreset="slide-in-bottom">
            <Dialog.Trigger asChild>
                <Button variant="outline">{triggerText}</Button>
            </Dialog.Trigger>

            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content>
                        <Dialog.Header>
                            <Dialog.Title>{title}</Dialog.Title>
                        </Dialog.Header>

                        <Dialog.Body>{content}</Dialog.Body>



                        <Dialog.CloseTrigger asChild>
                            <CloseButton size="sm" />
                        </Dialog.CloseTrigger>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    );
};

export default CustomDialog;
