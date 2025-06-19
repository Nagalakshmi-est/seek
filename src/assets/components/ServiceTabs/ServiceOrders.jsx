import { Box, HStack, Spacer, Text, Input, VStack, Button, Image, Checkbox } from '@chakra-ui/react'
import React, { useState } from 'react'
import ContainerWrapper from '../ContainerWraper/ContainerWraper'
import Navbar from '../Navbar'
import { HiMiniPlus } from "react-icons/hi2";
import './ServiceOrders.css'
import { PiDotOutlineFill } from "react-icons/pi";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import icon from '../../Images/Girlboyicon.png'
import Calendar from './Calander';
import Discount from '../../Images/Discount.png'
import { FaAngleRight } from "react-icons/fa6";
import { MdCurrencyRupee } from "react-icons/md";
import clinicstore from '../../Images/clinicstore.png'
import MapPin from '../../Images/map-pin.png'
import location from '../../Images/LocationMap.png'

const ServiceOrders = () => {
    const [showGst, setShowGst] = useState(false)

    return (<>
        <Navbar />
        <ContainerWrapper>

            <HStack gap="25px" align="start" mt="70px">


                <Box bg='white' h='auto' w='800px' borderRadius='20px' boxShadow='xl' mb='100px'>

                    <HStack p='30px'  >
                        <Text fontSize='17px' fontWeight='semibold'>Your Services Order </Text>
                        <Spacer />
                        <HiMiniPlus />
                        <Text
                            className='gradient-text'
                        > Add more</Text>

                    </HStack>
                    <VStack px='50px'>
                        <HStack w="100%" justifyContent="space-between" alignItems="center">
                            <VStack align="flex-start" maxW="70%">
                                <Text fontWeight='semibold' fontSize='lg'>Deep Tissue Massage</Text>
                                <Text fontSize="15px" fontWeight='semibold' mt='-10px'>
                                    For Male
                                </Text>
                            </VStack>

                        </HStack>
                        <HStack w="100%" justifyContent="space-between" alignItems="center">
                            <HStack display="inline-flex" alignItems="center">
                                <MdOutlineCurrencyRupee fontWeight='semibold' size='20px' color='#5B4C2D' />
                                <Text fontWeight='semibold' fontSize='20px' ml='-10px' > 4,000</Text>
                                <PiDotOutlineFill size='20px' color='#C1A15F' style={{ marginLeft: '-10px', marginTop: '5px' }} />
                                <Text fontSize='16px' ml='-10px' mt='5px' >60Mins</Text>

                            </HStack>
                            <Button borderRadius='xl'

                                border='1px solid #5B4C2D'

                                className='gradient-text' w='100px' h='35px' >Remove</Button>



                        </HStack>




                        <Box borderBottom="1px solid  #d3d3d3" width="100%" my={4} />


                        <HStack w="100%" justifyContent="space-between" alignItems="center">
                            <VStack align="flex-start" maxW="70%">
                                <Text fontWeight='semibold' fontSize='lg'>Swedish Message</Text>
                                <Text fontSize="15px" fontWeight='semibold' mt='-10px'>
                                    For Male
                                </Text>
                            </VStack>

                        </HStack>
                        <HStack w="100%" justifyContent="space-between" alignItems="center">
                            <HStack display="inline-flex" alignItems="center">
                                <MdOutlineCurrencyRupee fontWeight='semibold' size='20px' color='#5B4C2D' />
                                <Text fontWeight='semibold' fontSize='20px' ml='-10px' > 6,200</Text>
                                <PiDotOutlineFill size='20px' color='#C1A15F' style={{ marginLeft: '-10px', marginTop: '5px' }} />
                                <Text fontSize='16px' ml='-10px' mt='5px' >60Mins</Text>

                            </HStack>
                            <Button borderRadius='xl'

                                border='1px solid #5B4C2D'

                                className='gradient-text' w='100px' h='35px' >Remove</Button>



                        </HStack>
                        <Text color='#64748B' ml='-15px' fontWeight='semibold' alignSelf='flex-start' mt='45px'>Suggested Packages</Text>

                        <Box bg='white' borderRadius='23px' boxShadow='md' w='720px' h='150px' p='15px'>

                            <HStack w="100%" justifyContent="space-between" alignItems="center">
                                <VStack align="flex-start" maxW="70%">
                                    <Text fontWeight='bold' fontSize='lg'>Summer Combo</Text>
                                    <Text color='#64748B' fontSize='sm' >
                                        Deep Tissue Massage + Hot Stone Massage + Swedish Massage                                    </Text>
                                </VStack>

                                <Image src={icon} boxSize="60px" alt="massage icon" />
                            </HStack>
                            <HStack mt='20px' >
                                <HStack >
                                    <MdOutlineCurrencyRupee color='#5B4C2D' />

                                    <Text ml='-10px' fontWeight='semibold'>6,200</Text>
                                    <PiDotOutlineFill size='20px' color='#C1A15F' style={{ marginLeft: '-10px', marginTop: '5px' }} />
                                    <Text fontSize='sm' ml='-10px' >60Mins</Text>
                                </HStack>
                                <Spacer />
                                <Button variant='outline' borderRadius='xl' color='white' w='100px' h='35px' background='linear-gradient(45deg, #5B4C2D, #C1A15F)}'    >Add   </Button>

                            </HStack>
                        </Box>

                        <Text ml='-15px' fontWeight='semibold' alignSelf='flex-start' mt='20px'>Select Date</Text>

                        <Calendar />

                    </VStack>



                </Box>




                <Box bg='white' h='700px' w='400px' borderRadius='20px' boxShadow='md' px='30px' py='30px'>
                    <VStack align='flex-start' spacing={5} w="100%">
                        <Text fontSize='13px' fontWeight='semibold'>Offers & Discounts</Text>

                        <Box
                            bg='white'
                            h='60px'
                            borderRadius='xl'
                            w='100%'
                            boxShadow='sm'
                            px='15px'
                            display='flex'
                            alignItems='center'
                        >
                            <HStack w='100%'>
                                <Image src={Discount} alt='Discount Icon' boxSize="27px" />
                                <Text fontWeight='500'>Apply coupon</Text>
                                <Spacer />
                                <FaAngleRight size='25px' />
                            </HStack>


                        </Box>

                        <VStack align="flex-start" w='100%'>
                            <Checkbox.Root
                                size="sm"
                                mt="20px"
                                onCheckedChange={(event) => setShowGst(event.checked)}
                            >
                                <Checkbox.HiddenInput />
                                <Checkbox.Control sx={{
                                    '[data-state="checked"] &': {
                                        background: 'linear-gradient(45deg, #5B4C2D, #C1A15F)',
                                        borderColor: '#5B4C2D',
                                    },
                                }} />
                                <Text fontSize="13px" fontWeight="semibold">
                                    I have GST Number
                                </Text>
                            </Checkbox.Root>

                            {showGst && (
                                <Input placeholder="Enter your GST Number" h='50px' w='100%' borderRadius='xl' mt='10px' />
                            )}
                        </VStack>
                        {/* <Checkbox.Root size='sm' mt='20px' onCheckedChange={(e) => setShowGst(e === true)}>
                            <Checkbox.HiddenInput />
                            <Checkbox.Control />
                            <Text fontSize='13px' fontWeight='semibold'>I have GST Number</Text>
                        </Checkbox.Root>
                        {showGst && (
                            <Input
                                placeholder="Enter your GST Number"
                                h="50px"
                                borderRadius="xl"
                                mt="10px"
                            />
                        )} */}
                        {/*  */}

                        <Text fontSize='13px' fontWeight='semibold' mt='20px'>Payment Summary</Text>
                        <Box h='180px' bg='white' borderRadius='xl' boxShadow='md' w='100%' p='15px'>
                            <HStack w='100%'  > <Text fontSize='13px' >Selected Services</Text>
                                <FaAngleRight size='15px' />
                                <Spacer />
                                <MdCurrencyRupee style={{ marginRight: '-10px' }} color='#64748B' />
                                <Text fontSize='13px'>12,500</Text>
                            </HStack>
                            <Box borderBottom="1px solid  #d3d3d3" width="100%" my={4} />

                            <HStack w='100%' > <Text fontSize='13px'>Additional fee</Text>
                                <Spacer />
                                <MdCurrencyRupee style={{ marginRight: '-10px' }} color='#64748B' />
                                <Text fontSize='13px'>  50</Text>
                            </HStack>

                            <HStack w='100%' fontSize='13px' > <Text>Convenience Fee
                            </Text>
                                <Spacer />
                                <MdCurrencyRupee style={{ marginRight: '-10px' }} color='#64748B' />
                                <Text fontSize='13px'>100</Text>
                            </HStack>                        <Box borderBottom="1px solid  #d3d3d3" width="100%" my={4} />

                            <HStack w='100%' > <Text fontWeight='semibold'>Payable Amount
                            </Text>
                                <Spacer />
                                <MdCurrencyRupee style={{ marginRight: '-10px' }} color='#64748B' />
                                <Text fontWeight='semibold'>12,650</Text>
                            </HStack>
                        </Box>


                        <Text fontWeight='semibold' fontSize='13px' mt='20px'>Clinic or Store Location</Text>
                        <Box bg='white'
                            h='110px'
                            mt='6px'
                            borderRadius='2xl'
                            w='100%'
                            boxShadow='lg'
                            px='15px'
                            display='flex'
                            alignItems='center'>
                            <HStack>

                                <Box >   <Image src={clinicstore} />   </Box>
                                <Box mt='-10px'>
                                    <HStack w='100%'>                                     <Text>   Clinic/Store</Text>
                                        <Spacer />    <Image src={location} /></HStack>
                                    <HStack >
                                        <Image src={MapPin} h='20px' mb='10px' />
                                        <Text fontSize='xs' color='#64748B'>Lakeside Retreat, Madhapur, Hyderabad, Tel</Text>
                                    </HStack>

                                </Box>
                            </HStack>
                        </Box>
                        <Button variant='outline' borderRadius='xl' mt='30px' color='white' w='100%' background='linear-gradient(45deg, #5B4C2D, #C1A15F)}'    >Checkout Cart   </Button>



                    </VStack>
                </Box>

            </HStack>
        </ContainerWrapper ></>
    )
}

export default ServiceOrders