


import React, { useState, useRef, useEffect } from 'react';
import {
    HStack,
    Text,
    Box,
    VStack,
    Grid,
    SimpleGrid,
    Button,
    IconButton,
} from '@chakra-ui/react';
import { Flex, Spacer } from '@chakra-ui/react';


import './Calander.css'
import {
    format,
    addDays,
} from 'date-fns';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
const timeSlots = [
    '8:00 am - 8:30 am', '8:30 am - 9:00 am', '9:30 am - 10:00 am', '10:30 am - 11:00 am',
    '11:30 am - 12:00 pm', '12:30 pm - 1:00 pm', '2:00 pm - 2:30 pm', '2:30 pm - 3:00 pm',
    '3:00 pm - 3:30 pm', '3:30 pm - 4:00 pm', '4:00 pm - 4:30 pm', '4:30 pm - 5:00 pm',
    '5:30 pm - 6:00 pm', '6:00 pm - 6:30 pm', '6:30 pm - 7:00 pm', '7:00 pm - 7:30 pm',
];
const Calendar = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const scrollRef = useRef(null);
    const dateRefs = useRef({});

    const today = new Date();
    const oneMonthLater = new Date();
    oneMonthLater.setMonth(today.getMonth() + 1);

    const generateMonthDates = () => {
        const dates = [];
        let current = today;
        while (current <= oneMonthLater) {
            dates.push(current);
            current = addDays(current, 1);
        }
        return dates;
    };

    const isSelected = (date) =>
        format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');

    const scroll = (direction) => {
        const scrollAmount = 300;
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: direction * scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    // Auto-scroll to today's date on first render
    useEffect(() => {
        const todayKey = format(today, 'yyyy-MM-dd');
        const todayBox = dateRefs.current[todayKey];
        if (todayBox) {
            todayBox.scrollIntoView({
                behavior: 'smooth',
                inline: 'center',
                block: 'nearest',
            });
        }
    }, []);

    const currentMonth = format(selectedDate, 'MMMM, yyyy');

    return (
        <VStack spacing={4} align="center" w="full">
            {/* <HStack >
                <MdChevronLeft size='35' onClick={() => scroll(-1)}
                />
                <Text fontSize="md" fontWeight="bold" mb='10px'>
                    {currentMonth}
                </Text>
                <MdChevronRight onClick={() => scroll(1)}
                    size='35px'
                />
            </HStack> */}

            <Flex w="full" align="center">
                <MdChevronLeft
                    size="35"
                    onClick={() => scroll(-1)}
                    style={{ cursor: 'pointer' }}
                />

                <Spacer />

                <Text fontSize="md" fontWeight="bold" mb="10px" textAlign="center">
                    {currentMonth}
                </Text>

                <Spacer />

                <MdChevronRight
                    size="35"
                    onClick={() => scroll(1)}
                    style={{ cursor: 'pointer' }}
                />
            </Flex>


            <HStack spacing={2} align="center" w="full" maxW="518px">




                <Box
                    ref={scrollRef}
                    overflowX="auto"
                    whiteSpace="nowrap"
                    flex="1"
                    css={{
                        '&::-webkit-scrollbar': { display: 'none' },
                        scrollbarWidth: 'none',
                    }}
                >
                    <HStack spacing={3} w="max-content" px={2}>
                        {generateMonthDates().map((date) => {
                            const dateKey = format(date, 'yyyy-MM-dd');
                            return (
                                // <Box
                                //     key={dateKey}
                                //     ref={(el) => {
                                //         dateRefs.current[dateKey] = el;
                                //     }}
                                //     // px={3}
                                //     // py={3}
                                //     w='50px'
                                //     h='80px'
                                //     borderRadius="xl"
                                //     bg={
                                //         isSelected(date)
                                //             ? 'linear-gradient(90deg, #5B4C2D, #C1A15F)'
                                //             : 'gray.100'
                                //     }
                                //     color={isSelected(date) ? 'white' : 'black'}
                                //     textAlign="center"
                                //     cursor="pointer"

                                //     minW="65px"
                                //     onClick={() => setSelectedDate(date)}
                                //     transition="all 0.2s"
                                //     _hover={{
                                //         bg: isSelected(date)
                                //             ? 'linear-gradient(90deg, #5B4C2D, #C1A15F)'
                                //             : 'gray.200',
                                //     }}
                                // >
                                //     <Text fontSize="xs">{format(date, 'EEE')}</Text>
                                //     <Text fontWeight="bold" fontSize="md">
                                //         {format(date, 'd')}
                                //     </Text>
                                // </Box>
                                <Box
                                    key={dateKey}
                                    ref={(el) => {
                                        dateRefs.current[dateKey] = el;
                                    }}
                                    w="30px"
                                    h="80px"
                                    borderRadius="14px"
                                    bg={
                                        isSelected(date)
                                            ? 'linear-gradient(90deg, #5B4C2D, #C1A15F)'
                                            : 'gray.100'
                                    }
                                    color={isSelected(date) ? 'white' : 'black'}
                                    textAlign="center"
                                    cursor="pointer"
                                    display="flex"
                                    flexDirection="column"
                                    alignItems="center"
                                    justifyContent="center"
                                    minW="65px"
                                    onClick={() => setSelectedDate(date)}
                                    transition="all 0.2s"
                                    _hover={{
                                        bg: isSelected(date)
                                            ? 'linear-gradient(90deg, #5B4C2D, #C1A15F)'
                                            : 'gray.200',
                                    }}
                                >
                                    <Text fontSize="sm">{format(date, 'EEE')}</Text>
                                    <Text fontWeight="bold" fontSize="2xl">
                                        {format(date, 'd')}
                                    </Text>
                                </Box>

                            );
                        })}
                    </HStack>
                </Box>



            </HStack>
            <Text ml='-10px' fontWeight='semibold' alignSelf='flex-start' mt='20px'>Select Time</Text>

            <Grid templateColumns={{
                base: "repeat(1, 1fr)",
                sm: "repeat(2, 1fr)",
                md: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
                xl: "repeat(4, 1fr)"
            }} gap="2" mb='40px' mt='10px'>


                {
                    timeSlots.map((time) => (
                        <Box className='btn-gradient-1'
                            w="160px"
                            h="40px"
                            px="6px"
                            py="4px"
                            // borderRadius="10px"
                            // border="1px solid gray"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            cursor="pointer"
                        // transition="all 0.2s"
                        // _hover={{
                        //     borderColor: '#5B4C2D',       
                        //     color: '#5B4C2D',           
                        // }}
                        // color="#64748B"

                        >
                            <Text >{time}</Text>
                        </Box>
                    ))
                }
            </Grid>



            {/* <Grid
                templateColumns={{
                    base: 'repeat(1, 1fr)',
                    sm: 'repeat(2, 1fr)',
                    md: 'repeat(3, 1fr)',
                    lg: 'repeat(4, 1fr)',
                }}
                gap={4}
                mb="30px"
            >
                {timeSlots.map((time, index) => (
                    <Box
                        key={index}
                        w="160px"
                        h="40px"
                        px="6px"
                        py="4px"
                        borderRadius="lg"
                        border="1px solid gray"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        color="#64748B"
                        transition="all 0.3s ease"
                        _hover={{
                            border: '1px solid transparent',
                            background: 'linear-gradient(to right, #5B4C2D, #C1A15F)',
                            color: 'transparent',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        <Text fontWeight="medium">{time}</Text>
                    </Box>
                ))}
            </Grid> */}


        </VStack>
    );
};

export default Calendar;

